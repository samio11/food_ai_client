"use client";
import { Star, Clock, Flame, Tag, CheckCircle, XCircle, Zap, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FoodItem } from "@/app/types";

function StarRating({ rating }: { rating: string }) {
  const r = parseFloat(rating);
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn("size-3", i <= Math.round(r) ? "fill-amber-400 text-amber-400" : "text-white/20")}
        />
      ))}
      <span className="ml-1 text-xs font-semibold text-amber-400">{r.toFixed(1)}</span>
    </div>
  );
}

const spiceColor: Record<string, string> = {
  None: "text-slate-400",
  Mild: "text-green-400",
  Medium: "text-yellow-400",
  Hot: "text-orange-400",
  "Extra Hot": "text-red-500",
};

const dietColor: Record<string, string> = {
  Halal: "bg-green-500/15 text-green-400 border-green-500/25",
  Keto: "bg-blue-500/15 text-blue-400 border-blue-500/25",
  "Dairy-Free": "bg-purple-500/15 text-purple-400 border-purple-500/25",
  "Gluten-Free": "bg-amber-500/15 text-amber-400 border-amber-500/25",
  "Low-Carb": "bg-cyan-500/15 text-cyan-400 border-cyan-500/25",
  "Nut-Free": "bg-rose-500/15 text-rose-400 border-rose-500/25",
  Spicy: "bg-red-500/15 text-red-400 border-red-500/25",
  Vegan: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  None: "bg-white/5 text-white/40 border-white/10",
};

export default function FoodCard({ item, index }: { item: FoodItem; index: number }) {
  const available = item.is_available === "Available";
  const hasDiscount = item.discount_percent > 0;
  const dietClass = dietColor[item.dietary_tag] ?? "bg-white/5 text-white/40 border-white/10";

  return (
    <div
      className="food-card glass rounded-xl p-4 flex flex-col gap-3 relative overflow-hidden cursor-default"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {/* Rank badge */}
      <div className="absolute top-3 right-3 flex gap-1.5">
        {item.is_featured === "Yes" && (
          <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Award className="size-2.5" /> Featured
          </span>
        )}
        {item.is_new === "Yes" && (
          <span className="pulse-new flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
            <Zap className="size-2.5" /> New
          </span>
        )}
      </div>

      {/* Header */}
      <div className="pr-24">
        <p className="text-[10px] uppercase tracking-widest text-primary/60 font-semibold mb-0.5">{item.cuisine} · {item.category}</p>
        <h3 className="font-semibold text-sm text-white leading-snug">{item.name}</h3>
      </div>

      {/* Rating row */}
      <StarRating rating={item.rating} />

      {/* Stats */}
      <div className="flex items-center gap-3 text-xs text-white/50">
        <span className="flex items-center gap-1">
          <Flame className={cn("size-3", spiceColor[item.spice_level] ?? "text-white/40")} />
          {item.spice_level}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="size-3 text-white/30" />
          {item.prep_time_minutes}m
        </span>
        <span className="flex items-center gap-1">
          <Tag className="size-3 text-white/30" />
          {item.calories} kcal
        </span>
      </div>

      {/* Dietary */}
      <span className={cn("self-start text-[10px] font-semibold px-2 py-0.5 rounded-full border", dietClass)}>
        {item.dietary_tag}
      </span>

      {/* Price & status */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
        <div className="flex items-baseline gap-1.5">
          <span className="text-base font-bold text-white">${parseFloat(item.discounted_price).toFixed(2)}</span>
          {hasDiscount && (
            <>
              <span className="text-xs text-white/35 line-through">${parseFloat(item.price).toFixed(2)}</span>
              <span className="text-[10px] font-bold text-green-400 bg-green-400/10 px-1.5 py-0.5 rounded-full">
                -{item.discount_percent}%
              </span>
            </>
          )}
        </div>
        <span className={cn("flex items-center gap-1 text-[10px] font-semibold", available ? "text-green-400" : "text-red-400")}>
          {available ? <CheckCircle className="size-3" /> : <XCircle className="size-3" />}
          {item.is_available}
        </span>
      </div>

      {/* Review count */}
      <p className="text-[10px] text-white/30">{item.review_count.toLocaleString()} reviews</p>

      {/* Subtle bg glow based on availability */}
      <div className={cn(
        "absolute inset-0 pointer-events-none rounded-xl opacity-10",
        available
          ? "bg-gradient-to-br from-blue-600/20 via-transparent to-transparent"
          : "bg-gradient-to-br from-red-600/10 via-transparent to-transparent"
      )} />
    </div>
  );
}
