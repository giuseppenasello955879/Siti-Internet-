import React from 'react';
import { GYM_CONTACTS, INSTAGRAM_POSTS } from '../data/gymData';
import { Instagram, Heart, MessageCircle, ArrowUpRight } from 'lucide-react';

export const InstagramSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#080808] relative border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase mb-2">
              <Instagram className="w-4 h-4 text-[#FF6A1A]" />
              <span>COMMUNITY & QUOTIDIANITÀ</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white uppercase tracking-tight">
              SEGUICI SU INSTAGRAM <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E89455] to-[#FF6A1A]">
                @{GYM_CONTACTS.instagramUsername}
              </span>
            </h2>
          </div>

          <a
            href={GYM_CONTACTS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto px-5 py-2.5 rounded text-xs font-heading font-bold tracking-wider text-white bg-[#171717] border border-[#C56A32]/50 hover:bg-[#C56A32]/20 hover:border-[#FF6A1A] transition-all"
          >
            <span>VAI AL PROFILO INSTAGRAM</span>
            <ArrowUpRight className="w-4 h-4 text-[#E89455]" />
          </a>
        </div>

        {/* 4-Item Feed Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={GYM_CONTACTS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#121212] border border-[#222222] hover:border-[#C56A32]/60 rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Visual Header Mock */}
                <div className="relative aspect-square w-full bg-[#181818] overflow-hidden p-4 flex flex-col justify-between">
                  {/* Subtle dark pattern */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
                  
                  <div className="flex items-center justify-between relative z-10">
                    <span className="text-[10px] font-heading font-bold tracking-widest text-[#E89455] uppercase bg-[#0B0B0B]/80 px-2 py-0.5 rounded border border-[#C56A32]/30">
                      {post.tag}
                    </span>
                    <Instagram className="w-4 h-4 text-[#666] group-hover:text-[#E89455] transition-colors" />
                  </div>

                  {/* Centered Graphic Emblem */}
                  <div className="flex flex-col items-center justify-center py-6 relative z-10 text-center">
                    <div className="w-12 h-12 rounded-full border border-[#C56A32]/40 bg-[#1F1F1F] flex items-center justify-center text-[#E89455] font-heading font-bold text-sm mb-2 shadow-inner">
                      DS
                    </div>
                    <span className="text-xs font-heading text-white tracking-widest uppercase">
                      OLYMPIA GYM DS
                    </span>
                    <span className="text-[10px] text-[#777]">Piazza Armerina</span>
                  </div>

                  {/* Date footer in card image */}
                  <div className="text-[10px] text-[#666] relative z-10">
                    {post.date}
                  </div>
                </div>

                {/* Caption */}
                <div className="p-4">
                  <p className="text-xs text-[#B3B3B3] leading-relaxed line-clamp-3">
                    {post.caption}
                  </p>
                </div>
              </div>

              {/* Likes & Comments Bar */}
              <div className="px-4 py-3 bg-[#161616] border-t border-[#1F1F1F] flex items-center justify-between text-xs text-[#888]">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 group-hover:text-[#FF6A1A] transition-colors">
                    <Heart className="w-3.5 h-3.5 text-[#C56A32]" />
                    <span className="font-mono text-[11px]">{post.likes}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span className="font-mono text-[11px]">{post.comments}</span>
                  </span>
                </div>
                <span className="text-[10px] text-[#E89455] font-heading font-semibold uppercase tracking-wider">
                  Vedi Post →
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
