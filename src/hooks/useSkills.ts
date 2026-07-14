import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface DbSkill {
  id: string;
  title: string;
  category: string;
  description: string;
  steps: string[];
  extra_tip: string;
  image_url: string;
  likes: number;
  comments: number;
  saves: number;
  created_at: string;
  user_id: string;
  profile: {
    display_name: string | null;
    avatar_url: string | null;
  } | null;
}

export const useSkills = () => {
  return useQuery({
    queryKey: ["skills"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("skills")
        .select("*, profile:profiles!skills_user_id_fkey(display_name, avatar_url)")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data ?? []) as unknown as DbSkill[];
    },
  });
};
