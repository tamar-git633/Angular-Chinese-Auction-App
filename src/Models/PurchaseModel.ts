import { PersonModel } from "./PersonModel";
import { PresentModel } from "./PresentModel";

export interface PurchaseModel {
  id?: number;
  personId: number;
  person: PersonModel;
  presentId: number;
  present: PresentModel;
  purchaseDate?: Date;
}