import { useState } from "react";
import { Heart, MessageCircle, Bookmark, ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { SkillPost } from "@/data/mockData";

interface SkillCardProps {
  skill: SkillPost;
  compact?: boolean;
}

const SkillCard = ({ skill, compact = false }: SkillCardProps) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [likeCount, setLikeCount] = useState(skill.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  return (
    <div className="group rounded-xl border bg-card card-shadow hover:card-shadow-hover transition-all duration-300 overflow-hidden animate-fade-in">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={skill.image}
          alt={skill.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {skill.featured && (
          <div className="absolute top-3 left-3">
            <Badge className="hero-gradient border-0 text-primary-foreground text-xs font-semibold">
              ⭐ Skill of the {skill.featured === "day" ? "Day" : skill.featured === "week" ? "Week" : "Month"}
            </Badge>
          </div>
        )}
        <Badge variant="secondary" className="absolute top-3 right-3 text-xs">
          {skill.category}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Author */}
        <div className="flex items-center gap-2">
          <img
            src={skill.author.avatar}
            alt={skill.author.name}
            className="h-7 w-7 rounded-full object-cover ring-2 ring-background"
          />
          <span className="text-sm font-medium text-foreground">{skill.author.name}</span>
          <span className="text-xs text-muted-foreground ml-auto">{skill.createdAt}</span>
        </div>

        <h3 className="font-bold text-foreground leading-tight line-clamp-2">{skill.title}</h3>

        {!compact && (
          <p className="text-sm text-muted-foreground line-clamp-2">{skill.description}</p>
        )}

        {/* Steps */}
        {!compact && (
          <div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              {expanded ? "Hide steps" : `${skill.steps.length} steps`}
            </button>

            {expanded && (
              <div className="mt-2 space-y-2">
                {skill.steps.map((step, i) => (
                  <div key={i} className="flex gap-2 text-sm">
                    <span className="flex-shrink-0 flex items-center justify-center h-5 w-5 rounded-full bg-primary/10 text-primary text-xs font-bold">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground">{step}</span>
                  </div>
                ))}
                {skill.extraTip && (
                  <div className="flex gap-2 mt-2 p-2 rounded-lg bg-secondary text-sm">
                    <Lightbulb className="h-4 w-4 text-warning flex-shrink-0 mt-0.5" />
                    <span className="text-secondary-foreground">{skill.extraTip}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-1 pt-1 border-t">
          <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground" onClick={handleLike}>
            <Heart className={`h-4 w-4 ${liked ? "fill-red-500 text-red-500" : ""}`} />
            <span className="text-xs">{likeCount}</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
            <MessageCircle className="h-4 w-4" />
            <span className="text-xs">{skill.comments}</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-muted-foreground ml-auto"
            onClick={() => setSaved(!saved)}
          >
            <Bookmark className={`h-4 w-4 ${saved ? "fill-primary text-primary" : ""}`} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SkillCard;
