// Cost calculation utilities

export interface CostBreakdown {
  gemini: number;
  tts: number;
  storage: number;
  rendering: number;
  total: number;
}

// Pricing constants (USD)
export const PRICING = {
  gemini: {
    flash: {
      input: 0.075 / 1_000_000, // $0.075 per 1M input tokens
      output: 0.30 / 1_000_000, // $0.30 per 1M output tokens
    },
    pro: {
      input: 1.25 / 1_000_000, // $1.25 per 1M input tokens
      output: 5.00 / 1_000_000, // $5.00 per 1M output tokens
    },
    freeLimit: 1_500_000, // 1.5M tokens/month free
  },
  tts: {
    neural: 16.00 / 1_000_000, // $16 per 1M characters
    wavenet: 16.00 / 1_000_000, // $16 per 1M characters
    standard: 4.00 / 1_000_000, // $4 per 1M characters
  },
  storage: {
    r2: {
      storage: 0.015 / 1_000_000_000, // $0.015 per GB/month
      classA: 4.50 / 1_000_000, // $4.50 per million Class A operations
      classB: 0.36 / 1_000_000, // $0.36 per million Class B operations
      freeLimit: 10 * 1_000_000_000, // 10GB free
    },
  },
};

// Calculate Gemini API cost
export function calculateGeminiCost(
  inputTokens: number,
  outputTokens: number,
  model: 'flash' | 'pro' = 'flash'
): number {
  // Check if within free tier
  const totalTokens = inputTokens + outputTokens;
  if (totalTokens <= PRICING.gemini.freeLimit) {
    return 0;
  }

  const billableTokens = totalTokens - PRICING.gemini.freeLimit;
  const pricing = PRICING.gemini[model];

  // Approximate split between input/output for billable portion
  const inputRatio = inputTokens / totalTokens;
  const billableInput = billableTokens * inputRatio;
  const billableOutput = billableTokens * (1 - inputRatio);

  return (billableInput * pricing.input) + (billableOutput * pricing.output);
}

// Calculate TTS cost
export function calculateTTSCost(
  characterCount: number,
  voiceType: 'neural' | 'wavenet' | 'standard' = 'neural'
): number {
  return characterCount * PRICING.tts[voiceType];
}

// Calculate storage cost
export function calculateStorageCost(
  sizeBytes: number,
  operations: { classA: number; classB: number } = { classA: 0, classB: 0 }
): number {
  // Check if within free tier
  if (sizeBytes <= PRICING.storage.r2.freeLimit) {
    return 0;
  }

  const billableBytes = sizeBytes - PRICING.storage.r2.freeLimit;
  const storageCost = billableBytes * PRICING.storage.r2.storage;
  const operationsCost =
    operations.classA * PRICING.storage.r2.classA +
    operations.classB * PRICING.storage.r2.classB;

  return storageCost + operationsCost;
}

// Calculate total cost for a video generation
export function calculateVideoGenerationCost(params: {
  scriptCharacters: number;
  geminiInputTokens: number;
  geminiOutputTokens: number;
  voiceType?: 'neural' | 'wavenet' | 'standard';
  videoSizeBytes?: number;
}): CostBreakdown {
  const gemini = calculateGeminiCost(
    params.geminiInputTokens,
    params.geminiOutputTokens
  );

  const tts = calculateTTSCost(
    params.scriptCharacters,
    params.voiceType || 'neural'
  );

  const storage = params.videoSizeBytes
    ? calculateStorageCost(params.videoSizeBytes)
    : 0;

  const rendering = 0; // Free with Remotion self-hosted

  return {
    gemini,
    tts,
    storage,
    rendering,
    total: gemini + tts + storage + rendering,
  };
}

// Estimate cost for a video before generation
export function estimateVideoCost(params: {
  scriptLength: number; // in characters
  durationSeconds: number;
  voiceType?: 'neural' | 'wavenet' | 'standard';
}): CostBreakdown {
  // Estimate token counts (rough approximation)
  // Korean: ~1.5 tokens per character
  const estimatedInputTokens = params.scriptLength * 1.5 * 2; // prompt + context
  const estimatedOutputTokens = params.scriptLength * 1.5;

  // Estimate video size (roughly 1MB per 10 seconds at 1080p)
  const estimatedVideoSize = (params.durationSeconds / 10) * 1_000_000;

  return calculateVideoGenerationCost({
    scriptCharacters: params.scriptLength,
    geminiInputTokens: estimatedInputTokens,
    geminiOutputTokens: estimatedOutputTokens,
    voiceType: params.voiceType || 'neural',
    videoSizeBytes: estimatedVideoSize,
  });
}

// Format cost for display
export function formatCost(amount: number, currency: string = 'USD'): string {
  if (amount === 0) return '$0.00';

  if (amount < 0.01) {
    return `$${amount.toFixed(4)}`;
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(amount);
}

// Calculate monthly budget status
export interface BudgetStatus {
  used: number;
  remaining: number;
  percentUsed: number;
  projectedMonthly: number;
  status: 'ok' | 'warning' | 'critical' | 'exceeded';
  daysRemaining: number;
}

export function calculateBudgetStatus(
  currentMonthCost: number,
  monthlyBudget: number,
  dayOfMonth: number = new Date().getDate()
): BudgetStatus {
  const daysInMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    0
  ).getDate();

  const daysRemaining = daysInMonth - dayOfMonth;
  const dailyAverage = currentMonthCost / dayOfMonth;
  const projectedMonthly = dailyAverage * daysInMonth;

  const percentUsed = (currentMonthCost / monthlyBudget) * 100;

  let status: BudgetStatus['status'] = 'ok';
  if (currentMonthCost >= monthlyBudget) {
    status = 'exceeded';
  } else if (percentUsed >= 90 || projectedMonthly >= monthlyBudget * 1.1) {
    status = 'critical';
  } else if (percentUsed >= 70 || projectedMonthly >= monthlyBudget) {
    status = 'warning';
  }

  return {
    used: currentMonthCost,
    remaining: Math.max(0, monthlyBudget - currentMonthCost),
    percentUsed,
    projectedMonthly,
    status,
    daysRemaining,
  };
}
