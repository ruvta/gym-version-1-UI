import { LucideIcon } from "lucide-react";

export type HighlightProps = {
  icon: LucideIcon;
  iconClass: string;
  title: string;
  description: string;
};
export type MembershipBeneFitProps = string[];

export type SuccessStoriesProps = {
    name: string,
      achievement:string,
      image: string,
      quote: string,
      rating: number
}

export type FeaturedProgramsProps={
   title: string,
      category: string,
      image: string,
      duration: string,
      participants: string,
      level: string,
      description: string,
      times: string[]
}