import { LucideIcon } from "lucide-react";

export type GymRulesProps = {
    type: string;
    text: string
}
export type AboutCertificationsTypes = {

    icon: LucideIcon,
    iconClass: string,
    title: string,
    description: string,
    year: string

}
export type AdminTrainerType = {
    id: number,
    name: string,
    email: string,
    phone: string,
    specialty: string,
    rating: number,
    experience: string,
    certifications: string[],
    status: string,
    avatar: string,
    availability: string[]
}