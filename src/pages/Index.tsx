import { MOCK_SKILLS } from "@/data/mockData";
import SkillCard from "@/components/SkillCard";
import DbSkillCard from "@/components/DbSkillCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Users, Globe } from "lucide-react";
import heroImage from "@/assets/hero-illustration.png";
import { Link } from "react-router-dom";
import { useSkills } from "@/hooks/useSkills";

const featuredSkills = MOCK_SKILLS.filter((s) => s.featured);
const feedSkills = MOCK_SKILLS.filter((s) => !s.featured);

const stats = [
  { icon: Sparkles, label: "Skills Shared", value: "2,400+" },
  { icon: Users, label: "Community Members", value: "12K+" },
  { icon: Globe, label: "Countries", value: "85+" },
];

const Index = () => {
  const { data: dbSkills } = useSkills();

  return (
    <div className="pb-20 md:pb-0">
      {/* Hero */}
      <section className="relative overflow-hidden hero-gradient py-16 md:py-24">
        <div className="container grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-primary-foreground">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Share Your Skills,<br />
              <span className="opacity-90">Empower the World</span>
            </h1>
            <p className="text-lg opacity-90 max-w-md">
              Join a global community sharing practical, real-life skills through simple step-by-step tutorials.
            </p>
            <div className="flex gap-3">
              <Link to="/explore">
                <Button size="lg" variant="secondary" className="gap-2 font-semibold">
                  Explore Skills <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/share">
                <Button size="lg" variant="ghost" className="text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/10">
                  Share a Skill
                </Button>
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <img src={heroImage} alt="OpenSkill - Share skills with the world" className="w-full max-w-lg mx-auto drop-shadow-xl" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container -mt-8 relative z-10">
        <div className="grid grid-cols-3 gap-4 rounded-xl border bg-card card-shadow p-6">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="text-center">
              <Icon className="h-6 w-6 text-primary mx-auto mb-1" />
              <p className="text-2xl font-bold text-foreground">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Skills */}
      <section className="container mt-12 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">⭐ Featured Skills</h2>
          <Link to="/explore">
            <Button variant="ghost" size="sm" className="text-primary gap-1">
              View all <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </section>

      {/* Community Skills from DB */}
      {dbSkills && dbSkills.length > 0 && (
        <section className="container mt-12 space-y-6">
          <h2 className="text-2xl font-bold text-foreground">🌟 Community Skills</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dbSkills.map((skill) => (
              <DbSkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </section>
      )}

      {/* Feed */}
      <section className="container mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-foreground">🔥 Fresh Skills</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {feedSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
