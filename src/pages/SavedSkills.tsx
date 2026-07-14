import { Bookmark } from "lucide-react";
import { MOCK_SKILLS } from "@/data/mockData";
import SkillCard from "@/components/SkillCard";

const SavedSkills = () => {
  // Mock: show a couple saved skills
  const savedSkills = MOCK_SKILLS.slice(0, 3);

  return (
    <div className="container py-8 pb-24 md:pb-8 space-y-8">
      <div className="flex items-center gap-2">
        <Bookmark className="h-6 w-6 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Saved Skills</h1>
      </div>
      <p className="text-muted-foreground">Skills you've bookmarked for later</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedSkills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </div>
  );
};

export default SavedSkills;
