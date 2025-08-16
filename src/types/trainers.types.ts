import { HighlightProps } from "./home.types"

export type TrainersTypes ={
      id: string,
      name: string,
      specialty: string,
      image: string,
      rating: number,
      experience: string,
      certifications: string[],
      bio: string,
      availability:string
    }

    
    export type TrainersSpecialtiesTypes  = HighlightProps & {
        trainers:string
    }