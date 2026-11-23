import React, { useEffect, useState } from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import { Instagram, ArrowUpRight, Play, Layers, ExternalLink, RefreshCw } from 'lucide-react';

interface InstagramApiPost {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
}

export const InstagramSection: React.FC = () => {
  const [posts, setPosts] = useState<InstagramApiPost[]>([]);
  const [apiConfigured, setApiConfigured] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [embedLoaded, setEmbedLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadInstagramFeed() {
      try {
        const res = await fetch('/api/instagram');
        if (!res.ok) {
          throw new Error('Instagram endpoint unavailable');
        }
        const data = (await res.json()) as { configured?: boolean; posts?: InstagramApiPost[] };
        if (active) {
          setApiConfigured(Boolean(data.configured));
          setPosts(Array.isArray(data.posts) ? data.posts : []);
        }
      } catch {
        if (active) {
          setApiConfigured(false);
          setPosts([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadInstagramFeed();
    return () => {
      active = false;
    };
  }, []);

  const formatItalianDate = (isoDate: string) => {
    try {
      return new Intl.DateTimeFormat('it-IT', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(new Date(isoDate));
    } catch {
      return '';
    }
  };

  return (
    <section id="instagram" className="py-20 bg-[#080808] relative border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase mb-2">
              <Instagram className="w-4 h-4 text-[#FF6A1A]" />
              <span>FEED UFFICIALE · COMMUNITY &amp; ALLENAMENTI</span>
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

        {/* Mode 1: Custom Dark Grid when Instagram Graph API returns live posts */}
        {!loading && apiConfigured && posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {posts.slice(0, 8).map((post) => {
              const imageUrl = post.media_type === 'VIDEO' ? post.thumbnail_url || post.media_url : post.media_url;
              return (
                <a
                  key={post.id}
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#121212] border border-[#222222] hover:border-[#C56A32]/60 rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="relative aspect-square w-full bg-[#181818] overflow-hidden">
                      <img
                        src={imageUrl}
                        alt={post.caption ? post.caption.slice(0, 80) : 'Post Instagram Olympia Gym DS'}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent pointer-events-none" />

                      {post.media_type === 'VIDEO' && (
                        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white">
                          <Play className="w-3.5 h-3.5 fill-white" />
                        </div>
                      )}
                      {post.media_type === 'CAROUSEL_ALBUM' && (
                        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white">
                          <Layers className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>

                    <div className="p-4">
                      <p className="text-xs text-[#B3B3B3] leading-relaxed line-clamp-3">
                        {post.caption || 'Scopri i nuovi contenuti su @olympiagymds.'}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-3 bg-[#161616] border-t border-[#1F1F1F] flex items-center justify-between text-xs text-[#888]">
                    <span className="text-[11px] font-mono text-[#888]">
                      {formatItalianDate(post.timestamp)}
                    </span>
                    <span className="text-[10px] text-[#E89455] font-heading font-semibold uppercase tracking-wider flex items-center gap-1">
                      <span>Apri su IG</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        ) : (
          /* Mode 2: Official Live Instagram Profile & Posts Embed */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Info / Brand Bridge Card */}
            <div className="lg:col-span-4 rounded-xl bg-[#121212] border border-[#222222] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#181818] border-2 border-[#C56A32] flex items-center justify-center text-[#E89455] font-heading font-bold text-lg">
                    DS
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-bold text-white tracking-wide uppercase">
                      @{GYM_CONTACTS.instagramUsername}
                    </h3>
                    <span className="text-xs text-[#888]">Olympia Gym DS · Piazza Armerina</span>
                  </div>
                </div>

                <p className="text-sm text-[#B7B7B7] leading-relaxed mb-6">
                  Ogni giorno condividiamo sul nostro profilo ufficiale Instagram trasformazioni reali, dettagli tecnici sulle esecuzioni in sala pesi e il lavoro quotidiano dello Studio Personal Coaching DS.
                </p>

                <div className="space-y-2.5 pt-4 border-t border-[#1F1F1F] text-xs text-[#CCCCCC]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#888]">Profilo Ufficiale</span>
                    <span className="font-semibold text-white">@{GYM_CONTACTS.instagramUsername}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#888]">Sede</span>
                    <span className="text-white">Via Pietro Mascagni · Piazza Armerina</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#1F1F1F] space-y-3">
                <a
                  href={GYM_CONTACTS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded text-xs font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] hover:brightness-110 transition-all shadow-[0_0_20px_rgba(197,106,50,0.3)]"
                >
                  <Instagram className="w-4 h-4" />
                  <span>SEGUICI SU INSTAGRAM</span>
                </a>
                <p className="text-[11px] text-[#777] text-center">
                  Se il tuo browser blocca i contenuti di terze parti, clicca sul pulsante qui sopra per aprire il profilo diretto.
                </p>
              </div>
            </div>

            {/* Right Live Official Instagram Embed Container */}
            <div className="lg:col-span-8 rounded-xl bg-[#121212] border border-[#C56A32]/40 overflow-hidden shadow-2xl flex flex-col">
              <div className="px-5 py-3 bg-[#171717] border-b border-[#242424] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-heading font-bold tracking-wider text-[#E89455] uppercase">
                  <Instagram className="w-4 h-4 text-[#FF6A1A]" />
                  <span>ANTEPRIMA LIVE PROFILO E POST · @{GYM_CONTACTS.instagramUsername}</span>
                </div>
                <a
                  href={GYM_CONTACTS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#B7B7B7] hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  <span>Apri su Instagram</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="relative flex-1 min-h-[480px] bg-white">
                {!embedLoaded && (
                  <div className="absolute inset-0 bg-[#141414] flex flex-col items-center justify-center gap-3 text-xs text-[#999] z-10 pointer-events-none">
                    <RefreshCw className="w-5 h-5 text-[#E89455] animate-spin" />
                    <span>Caricamento dei post da Instagram in corso...</span>
                  </div>
                )}
                <iframe
                  title={`Feed Instagram ufficiale @${GYM_CONTACTS.instagramUsername}`}
                  src={`https://www.instagram.com/${GYM_CONTACTS.instagramUsername}/embed/`}
                  className="w-full h-[520px] border-0"
                  loading="lazy"
                  onLoad={() => setEmbedLoaded(true)}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
