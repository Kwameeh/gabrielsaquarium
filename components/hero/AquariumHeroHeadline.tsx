'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Sparkles, Zap } from 'lucide-react';

interface AquariumHeroHeadlineProps {
  badge?: string;
  headline?: string;
  subheadline?: string;
  primaryCta?: string;
  secondaryCta?: string;
  experienceItems?: string[];
}

interface HighlightRule {
  phrase: string;
  render: (match: string, key: number) => React.ReactNode;
}

const DEFAULT_EXPERIENCE_ITEMS = [
  '19+ · Years Experience',
  '170+ · Projects Delivered',
  'Fast Turnaround · Build & Installation',
];

function renderHighlightedText(text: string, rules: HighlightRule[]): React.ReactNode {
  if (!text) return text;

  const escaped = rules
    .map((r) => r.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
  const pattern = new RegExp(`(\\*\\*[^*]+\\*\\*|${escaped})`, 'gi');

  const parts = text.split(pattern);
  return parts.map((part, index) => {
    if (!part) return null;

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <span
          key={index}
          className="inline-block bg-[#F8B828] text-[#031A44] font-semibold px-2 py-0.5 rounded-none"
        >
          {part.slice(2, -2)}
        </span>
      );
    }

    const matchedRule = rules.find(
      (rule) => rule.phrase.toLowerCase() === part.toLowerCase()
    );
    if (matchedRule) {
      return matchedRule.render(part, index);
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

function parseExperienceItem(item: string): { lead: string; label: string } {
  const delimiterMatch = item.split(/\s*[·|]\s*/);
  if (delimiterMatch.length >= 2) {
    return {
      lead: delimiterMatch[0].trim(),
      label: delimiterMatch.slice(1).join(' · ').trim(),
    };
  }

  const numericMatch = item.match(/^(\d+\+)\s+(.+)$/);
  if (numericMatch) {
    return {
      lead: numericMatch[1],
      label: numericMatch[2],
    };
  }

  const fastMatch = item.match(/^(Fast\s+Turnaround)\s+(.+)$/i);
  if (fastMatch) {
    return {
      lead: fastMatch[1],
      label: fastMatch[2],
    };
  }

  return { lead: item, label: '' };
}

const HEADLINE_RULES: HighlightRule[] = [
  {
    phrase: 'Living Masterpiece',
    render: (match, key) => (
      <span
        key={key}
        className="inline-block bg-[#F8B828] text-[#031A44] font-semibold px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-none shadow-[0_6px_24px_rgba(248,184,40,0.4)] leading-[1.08] align-baseline"
      >
        {match}
      </span>
    ),
  },
];

const SUBHEADLINE_RULES: HighlightRule[] = [
  {
    phrase: 'Custom-crafted aquariums',
    render: (match, key) => (
      <span
        key={key}
        className="inline-block bg-[#0762BF]/80 border border-[#7CE0FF]/50 text-white font-semibold px-2 py-0.5 rounded-none shadow-sm"
      >
        {match}
      </span>
    ),
  },
  {
    phrase: 'living reefs',
    render: (match, key) => (
      <span
        key={key}
        className="inline-block bg-[#0762BF]/80 border border-[#7CE0FF]/50 text-white font-semibold px-2 py-0.5 rounded-none shadow-sm"
      >
        {match}
      </span>
    ),
  },
  {
    phrase: 'transform your space',
    render: (match, key) => (
      <span
        key={key}
        className="inline-block bg-[#F8B828]/20 border border-[#F8B828]/60 text-[#FFE28A] font-semibold px-2 py-0.5 rounded-none"
      >
        {match}
      </span>
    ),
  },
];

export function AquariumHeroHeadline({
  badge = "Ghana's Premier Aquarium Specialist",
  headline = 'Your Space Deserves a Living Masterpiece',
  subheadline = 'Custom-crafted aquariums and living reefs, designed to transform your space.',
  primaryCta = 'Browse Tanks',
  secondaryCta = 'Get a Custom Quote',
  experienceItems,
}: AquariumHeroHeadlineProps) {
  const items = experienceItems && experienceItems.length > 0 ? experienceItems : DEFAULT_EXPERIENCE_ITEMS;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 px-4 sm:px-6 select-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center max-w-4xl w-full"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 shadow-lg mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#F8B828]" />
          <span className="text-[11px] font-semibold tracking-wider uppercase text-white/95">
            {badge}
          </span>
        </div>

        <h1 className="text-white font-medium text-[clamp(2rem,4.4vw,4.5rem)] tracking-[-0.03em] leading-[1.12] font-heading drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]">
          {renderHighlightedText(headline, HEADLINE_RULES)}
        </h1>

        <p className="mt-4 text-xs sm:text-sm md:text-base text-white/90 max-w-xl font-normal tracking-wide leading-[1.9] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
          {renderHighlightedText(subheadline, SUBHEADLINE_RULES)}
        </p>

        {/* Interactive CTA buttons in hero center */}
        <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3.5 pointer-events-auto">
          <a
            href="#tanks"
            className="px-6 py-3 rounded-full text-xs font-semibold bg-[#0762BF] text-white hover:bg-[#0652A1] shadow-[0_6px_24px_rgba(7,98,191,0.5)] hover:shadow-[0_8px_32px_rgba(7,98,191,0.7)] transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>{primaryCta}</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
          <a
            href="#custom"
            className="px-6 py-3 rounded-full text-xs font-semibold bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/30 shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
          >
            {secondaryCta}
          </a>
        </div>

        {/* Proof & Turnaround Bar at the bottom of hero */}
        {items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 sm:mt-10 w-full max-w-2xl pointer-events-auto"
          >
            <div className="grid grid-cols-3 rounded-none bg-black/45 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.35)] divide-x divide-white/15">
              {items.map((item, index) => {
                const { lead, label } = parseExperienceItem(item);
                const isTurnaround = /fast|turnaround|rapid|quick/i.test(lead);

                return (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center px-2 sm:px-5 py-3 sm:py-3.5 text-center"
                  >
                    <div
                      className={`font-heading font-bold tracking-tight flex items-center justify-center gap-1 leading-tight ${
                        isTurnaround
                          ? 'text-xs sm:text-base md:text-lg text-[#7CE0FF]'
                          : 'text-base sm:text-xl md:text-2xl text-[#F8B828]'
                      }`}
                    >
                      {isTurnaround && (
                        <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F8B828] shrink-0 hidden sm:inline-block" />
                      )}
                      <span>{lead}</span>
                    </div>
                    {label && (
                      <span className="mt-0.5 text-[10px] sm:text-xs font-medium text-white/85 leading-snug">
                        {label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default AquariumHeroHeadline;
