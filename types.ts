
export interface Speaker {
  name: string;
  time: string;
  imageUrl: string;
}

export interface DaySchedule {
  dayName: string;
  date: string;
  speakers: Speaker[];
  color: string;
  gradient: string;
}
