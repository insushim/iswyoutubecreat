export interface SSMLOptions {
  breakTime?: string; // e.g., "500ms", "1s"
  emphasis?: 'strong' | 'moderate' | 'reduced';
  rate?: 'x-slow' | 'slow' | 'medium' | 'fast' | 'x-fast';
  pitch?: 'x-low' | 'low' | 'medium' | 'high' | 'x-high';
  volume?: 'silent' | 'x-soft' | 'soft' | 'medium' | 'loud' | 'x-loud';
}

export class SSMLBuilder {
  private content: string[] = [];

  constructor() {
    this.content = [];
  }

  // Add plain text
  addText(text: string): SSMLBuilder {
    this.content.push(this.escapeXML(text));
    return this;
  }

  // Add a break/pause
  addBreak(time: string = '500ms'): SSMLBuilder {
    this.content.push(`<break time="${time}"/>`);
    return this;
  }

  // Add emphasized text
  addEmphasis(text: string, level: 'strong' | 'moderate' | 'reduced' = 'moderate'): SSMLBuilder {
    this.content.push(`<emphasis level="${level}">${this.escapeXML(text)}</emphasis>`);
    return this;
  }

  // Add text with prosody (rate, pitch, volume)
  addProsody(text: string, options: Partial<SSMLOptions>): SSMLBuilder {
    const attrs: string[] = [];
    if (options.rate) attrs.push(`rate="${options.rate}"`);
    if (options.pitch) attrs.push(`pitch="${options.pitch}"`);
    if (options.volume) attrs.push(`volume="${options.volume}"`);

    if (attrs.length > 0) {
      this.content.push(`<prosody ${attrs.join(' ')}>${this.escapeXML(text)}</prosody>`);
    } else {
      this.content.push(this.escapeXML(text));
    }
    return this;
  }

  // Add a sentence
  addSentence(text: string): SSMLBuilder {
    this.content.push(`<s>${this.escapeXML(text)}</s>`);
    return this;
  }

  // Add a paragraph
  addParagraph(text: string): SSMLBuilder {
    this.content.push(`<p>${this.escapeXML(text)}</p>`);
    return this;
  }

  // Add sub (substitute pronunciation)
  addSub(text: string, alias: string): SSMLBuilder {
    this.content.push(`<sub alias="${alias}">${this.escapeXML(text)}</sub>`);
    return this;
  }

  // Add say-as for specific types (date, time, telephone, etc.)
  addSayAs(text: string, interpretAs: string, format?: string): SSMLBuilder {
    const formatAttr = format ? ` format="${format}"` : '';
    this.content.push(`<say-as interpret-as="${interpretAs}"${formatAttr}>${this.escapeXML(text)}</say-as>`);
    return this;
  }

  // Build the final SSML string
  build(): string {
    return `<speak>${this.content.join('')}</speak>`;
  }

  // Reset the builder
  reset(): SSMLBuilder {
    this.content = [];
    return this;
  }

  private escapeXML(text: string): string {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }
}

// Utility function to convert plain script to SSML with natural pauses
export function scriptToSSML(script: string): string {
  const builder = new SSMLBuilder();

  // Split by paragraphs (double newlines)
  const paragraphs = script.split(/\n\n+/);

  for (let i = 0; i < paragraphs.length; i++) {
    const paragraph = paragraphs[i].trim();
    if (!paragraph) continue;

    // Split by sentences
    const sentences = paragraph.match(/[^.!?]+[.!?]+/g) || [paragraph];

    for (const sentence of sentences) {
      builder.addSentence(sentence.trim());
    }

    // Add pause between paragraphs
    if (i < paragraphs.length - 1) {
      builder.addBreak('800ms');
    }
  }

  return builder.build();
}

// Create SSML with emphasis on keywords
export function createEmphasizedSSML(
  script: string,
  keywords: string[]
): string {
  let ssmlContent = script;

  // Replace keywords with emphasized versions
  for (const keyword of keywords) {
    const regex = new RegExp(`(${keyword})`, 'gi');
    ssmlContent = ssmlContent.replace(
      regex,
      `<emphasis level="moderate">$1</emphasis>`
    );
  }

  return `<speak>${ssmlContent}</speak>`;
}

// Create SSML for different content types
export function createContentSSML(
  script: string,
  contentType: 'motivational' | 'educational' | 'storytelling' | 'quicktip'
): string {
  const builder = new SSMLBuilder();

  const paragraphs = script.split(/\n\n+/);

  for (let i = 0; i < paragraphs.length; i++) {
    const paragraph = paragraphs[i].trim();
    if (!paragraph) continue;

    switch (contentType) {
      case 'motivational':
        // More dynamic prosody for motivational content
        if (i === 0) {
          // Opening with energy
          builder.addProsody(paragraph, { rate: 'medium', pitch: 'high', volume: 'loud' });
        } else if (i === paragraphs.length - 1) {
          // Closing with inspiration
          builder.addProsody(paragraph, { rate: 'slow', pitch: 'high' });
        } else {
          builder.addText(paragraph);
        }
        break;

      case 'educational':
        // Clear, moderate pace for educational content
        builder.addProsody(paragraph, { rate: 'medium', pitch: 'medium' });
        break;

      case 'storytelling':
        // Varied pacing for storytelling
        builder.addProsody(paragraph, { rate: 'medium' });
        break;

      case 'quicktip':
        // Faster pace for quick tips
        builder.addProsody(paragraph, { rate: 'fast', pitch: 'medium' });
        break;

      default:
        builder.addText(paragraph);
    }

    if (i < paragraphs.length - 1) {
      builder.addBreak('600ms');
    }
  }

  return builder.build();
}
