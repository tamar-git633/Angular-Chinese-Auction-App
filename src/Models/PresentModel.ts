import { DonorModel } from "./DonorModel";

export interface PresentModel{
  id?: number;         
  name: string; 
  description: string;
  donorId: number;
  price: Number;
  pictureUrl: string;
  purchaseAmount: Number;
  categoryId?: number;
  winnerId?: number;
  winnerName: string;
  [key: string]: any;
}