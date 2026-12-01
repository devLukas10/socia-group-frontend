"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Eye,
  MessageSquare,
  ArrowUpRight,
  BadgeCheck,
  Sparkles,
} from "lucide-react";
import { PlatformBadge } from "./PlatformBadge";

interface GroupCardProps {
  group: any;
  index: number;
  onSelectGroup?: (group: any) => void;
  onSelectAuthor?: (author: any, e: React.MouseEvent) => void;
  onJoinGroup?: (group: any, e: React.MouseEvent) => void;
}


function formatViews(num: number) {
  if (num >= 1000) {
      return (num / 1000).toFixed(1).replace('.0', '') + 'k';
  }
  return num.toString();
}

function getPlatformBadgeStyle(platform: any) {
  const styles: any = {
      'WhatsApp': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
      'Telegram': 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
      'Discord': 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
      'Facebook': 'bg-blue-600/15 text-blue-700 dark:text-blue-300 border-blue-500/30'
  };
  return styles[platform] || 'bg-slate-100 text-slate-700';
}

export function GroupCard({
  group,
  index,
  onSelectGroup,
  onSelectAuthor,
  onJoinGroup,
}: GroupCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.35,
        delay: Math.min((index % 6) * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}>
      <article className="group-card min-h-80 flex flex-col justify-between bg-white dark:bg-navy-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 hover:border-brand-500/60 dark:hover:border-brand-500/60 shadow-sm hover:shadow-xl hover:shadow-brand-600/10 p-5 sm:p-6">
                    <div>
                        <div className="flex items-start justify-between gap-3 mb-4">
                            <div className="flex items-center gap-3.5">
                                <div className={`h-13 w-13 rounded-2xl bg-linear-to-br ${group.colorBg} flex items-center justify-center text-2xl shadow-md shrink-0`}>
                                    {group.emoji}
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] border ${getPlatformBadgeStyle(group.platform)}`}>
                                          {group.platform}
                                        </span>
                                        <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                                          • {group.category}
                                        </span>
                                    </div>
                                    <h3 className="font-display text-base sm:text-lg text-navy-900 dark:text-white leading-snug line-clamp-1">
                                      {group.name}
                                    </h3>
                                </div>
                            </div>

                            <button title={group.saved ? 'Remover dos salvos' : 'Salvar grupo'} className="p-2 rounded-xl text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-navy-800 transition-colors shrink-0 cursor-pointer">
                                <i data-lucide="bookmark" className="w-4 h-4 ${group.saved ? 'fill-brand-600 text-brand-600' : ''}"></i>
                            </button>
                        </div>

                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-5">
                          {group.description}
                        </p>
                    </div>

                    <div>
                        <div className="flex items-center justify-between py-3 border-t border-slate-100 dark:border-slate-800/80 text-xs">

                            <button className="flex items-center gap-2 group/author text-left hover:text-brand-600 dark:hover:text-brand-400 transition-colors cursor-pointer">
                                <img
                                  alt={group.author} className="w-6 h-6 rounded-full object-cover ring-2 ring-transparent group-hover/author:ring-brand-500 transition-all"
                                />
                                <span className="text-slate-700 dark:text-slate-300 group-hover/author:text-brand-600 dark:group-hover/author:text-brand-400 truncate max-w-32.5">
                                  {group.author}
                                </span>
                            </button>

                            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-navy-800 px-2.5 py-1 rounded-lg">
                                <i className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400">
                                  <Eye size={15}/>
                                </i>
                                <span>{formatViews(group.views)} views</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-2.5 pt-2">
                            <button className="col-span-5 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-navy-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer">
                                <i className="w-4 h-4 text-brand-600 dark:text-brand-400">
                                  <MessageSquare size={17} />
                                </i>
                                <span>{group.comments.length}</span>
                                <span className="hidden sm:inline">Comentar</span>
                            </button>

                            <button className="col-span-7 py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-[0.98] text-white text-xs sm:text-sm shadow-md shadow-brand-600/20 flex items-center justify-center gap-1.5 transition-all cursor-pointer">
                                <span>Juntar-se</span>
                                <ArrowUpRight size={17} />
                            </button>
                        </div>
                    </div>
                </article>
    
    </motion.article>
  );
}
