ALTER TABLE public.skills DROP CONSTRAINT skills_user_id_fkey;
ALTER TABLE public.skills ADD CONSTRAINT skills_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;