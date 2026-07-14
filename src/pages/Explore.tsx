import { useState } from "react";
import { CATEGORIES, MOCK_SKILLS } from "@/data/mockData";
import SkillCard from "@/components/SkillCard";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import * as Icons from "lucide-react";

const Explore = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filtered = MOCK_SKILLS.filter((s) => {
    const matchCat = !activeCategory || s.category === activeCategory;
    const matchSearch = !search || s.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="container py-8 pb-24 md:pb-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Explore Skills</h1>
        <p className="text-muted-foreground mt-1">Discover practical skills from people around the world</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search skills..."
          className="pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            !activeCategory ? "hero-gradient text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-muted"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => {
          const IconComponent = (Icons as any)[cat.icon];
          return (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5 ${
                activeCategory === cat.name
                  ? "hero-gradient text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
            >
              {IconComponent && <IconComponent className="h-3.5 w-3.5" />}
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">No skills found. Try a different search or category.</p>
        </div>
      )}
    </div>
  );
};

export default Explore;
