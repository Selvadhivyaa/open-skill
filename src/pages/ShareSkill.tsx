import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { CATEGORIES } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Upload, Lightbulb, LogIn } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

const ShareSkill = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState(["", "", ""]);
  const [extraTip, setExtraTip] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ title?: string; category?: string; steps?: string }>({});

  const addStep = () => setSteps([...steps, ""]);
  const removeStep = (i: number) => setSteps(steps.filter((_, idx) => idx !== i));
  const updateStep = (i: number, val: string) => {
    const next = [...steps];
    next[i] = val;
    setSteps(next);
  };

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!title.trim()) newErrors.title = "Skill title is required.";
    if (!category) newErrors.category = "Please select a category.";
    if (!steps.some((s) => s.trim())) newErrors.steps = "At least one step is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to share a skill.");
      return;
    }
    if (!validate()) {
      toast.error("Please fill all required fields before sharing your skill.");
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("skills").insert({
      user_id: user.id,
      title: title.trim(),
      category,
      description: description.trim(),
      steps: steps.filter((s) => s.trim()),
      extra_tip: extraTip.trim(),
    });
    setSubmitting(false);

    if (error) {
      toast.error("Failed to share skill. Please try again.");
      return;
    }

    await queryClient.invalidateQueries({ queryKey: ["skills"] });
    toast.success("Skill shared successfully! 🎉", {
      description: "Your skill is now visible to the community.",
    });
    setTitle("");
    setCategory("");
    setDescription("");
    setSteps(["", "", ""]);
    setExtraTip("");
  };

  if (!user) {
    return (
      <div className="container max-w-md py-24 text-center space-y-4">
        <LogIn className="h-12 w-12 text-primary mx-auto" />
        <h2 className="text-xl font-bold text-foreground">Please sign in to share a skill</h2>
        <p className="text-muted-foreground">You need an account to contribute to the community.</p>
        <Button asChild className="hero-gradient border-0 text-primary-foreground">
          <Link to="/signin">Sign In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-8 pb-24 md:pb-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Share a Skill</h1>
        <p className="text-muted-foreground mt-1">Teach something useful to the community</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Image Upload */}
        <div className="border-2 border-dashed rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer bg-card">
          <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Click to upload a cover image</p>
          <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="title">Skill Title <span className="text-destructive">*</span></Label>
            <Input id="title" placeholder="e.g. How to bake sourdough bread" value={title} onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: undefined })); }} className={errors.title ? "border-destructive" : ""} />
            {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
          </div>
          <div className="space-y-2">
            <Label>Category <span className="text-destructive">*</span></Label>
            <Select value={category} onValueChange={(v) => { setCategory(v); setErrors((p) => ({ ...p, category: undefined })); }}>
              <SelectTrigger className={errors.category ? "border-destructive" : ""}><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat.name} value={cat.name}>{cat.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && <p className="text-sm text-destructive">{errors.category}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="desc">Description</Label>
          <Textarea id="desc" placeholder="Brief description of what people will learn..." value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
        </div>

        {/* Steps */}
        <div className="space-y-3">
          <Label>Step-by-Step Guide <span className="text-destructive">*</span></Label>
          {steps.map((step, i) => (
            <div key={i} className="flex gap-2 items-start">
              <span className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary text-sm font-bold mt-1">
                {i + 1}
              </span>
              <Input
                placeholder={`Step ${i + 1}...`}
                value={step}
                onChange={(e) => { updateStep(i, e.target.value); setErrors((p) => ({ ...p, steps: undefined })); }}
                className={`flex-1 ${errors.steps && !steps.some((s) => s.trim()) ? "border-destructive" : ""}`}
              />
              {steps.length > 1 && (
                <Button type="button" variant="ghost" size="icon" onClick={() => removeStep(i)} className="text-muted-foreground hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          {errors.steps && <p className="text-sm text-destructive">{errors.steps}</p>}
          <Button type="button" variant="outline" size="sm" onClick={addStep} className="gap-1">
            <Plus className="h-4 w-4" /> Add Step
          </Button>
        </div>

        {/* Extra Tip */}
        <div className="space-y-2">
          <Label className="flex items-center gap-1">
            <Lightbulb className="h-4 w-4 text-warning" /> Extra Tip (optional)
          </Label>
          <Input placeholder="Share a bonus tip..." value={extraTip} onChange={(e) => setExtraTip(e.target.value)} />
        </div>

        <Button type="submit" size="lg" disabled={submitting} className="w-full hero-gradient border-0 text-primary-foreground font-semibold hover:opacity-90">
          {submitting ? "Sharing..." : "Share Your Skill 🚀"}
        </Button>
      </form>
    </div>
  );
};

export default ShareSkill;
