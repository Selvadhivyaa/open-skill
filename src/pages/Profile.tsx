import { Button } from "@/components/ui/button";
import { Calendar, Settings, LogIn } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import { useSkills } from "@/hooks/useSkills";
import DbSkillCard from "@/components/DbSkillCard";

const Profile = () => {
  const { user, loading, signOut } = useAuth();
  const { data: allSkills } = useSkills();
  const userSkills = allSkills?.filter((s) => s.user_id === user?.id) ?? [];

  if (loading) {
    return (
      <div className="container py-24 text-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container max-w-md py-24 text-center space-y-6">
        <div className="bg-card rounded-2xl p-10 card-shadow space-y-4">
          <LogIn className="h-12 w-12 text-primary mx-auto" />
          <h2 className="text-xl font-bold text-foreground">Please sign in to view your profile</h2>
          <p className="text-sm text-muted-foreground">You need to be logged in to access your profile page.</p>
          <Button asChild className="hero-gradient border-0 text-primary-foreground font-semibold">
            <Link to="/signin">Sign In</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 md:pb-8">
      {/* Cover */}
      <div className="h-40 hero-gradient" />

      <div className="container -mt-16 space-y-8">
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="h-28 w-28 rounded-full border-4 border-card bg-primary/10 flex items-center justify-center card-shadow">
            <span className="text-3xl font-bold text-primary">
              {user.email?.charAt(0).toUpperCase() ?? "U"}
            </span>
          </div>
          <div className="flex-1 pt-4 sm:pt-8">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">{user.email?.split("@")[0] ?? "User"}</h1>
                <p className="text-muted-foreground text-sm">{user.email}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-1">
                  <Settings className="h-4 w-4" /> Edit Profile
                </Button>
                <Button variant="ghost" size="sm" onClick={signOut}>
                  Sign Out
                </Button>
              </div>
            </div>
            <p className="text-sm text-foreground mt-2 max-w-md">
              Welcome to OpenSkill! Share your skills with the community 🚀
            </p>
            <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Joined {new Date(user.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-6 border-b pb-4">
          <div className="text-center">
            <p className="text-xl font-bold text-foreground">{userSkills.length}</p>
            <p className="text-xs text-muted-foreground">Skills</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-foreground">0</p>
            <p className="text-xs text-muted-foreground">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-foreground">0</p>
            <p className="text-xs text-muted-foreground">Following</p>
          </div>
        </div>

        {/* Skills */}
        <div>
          <h2 className="text-xl font-bold text-foreground mb-4">Posted Skills</h2>
          {userSkills.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-6">
              {userSkills.map((skill) => (
                <DbSkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">You haven't shared any skills yet. <Link to="/share" className="text-primary hover:underline">Share your first skill!</Link></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
