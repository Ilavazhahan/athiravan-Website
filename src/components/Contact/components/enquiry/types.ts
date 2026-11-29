export interface FormValues {
  need: string;
  use: string;
  name: string;
  phone: string;
  email: string;
  town: string;
  /** Slider position 0..100 (maps to roughly 1 kg – 3 t). */
  cap: number;
  room: string;
  msg: string;
  reply: string;
}

export type FieldId = 'name' | 'phone' | 'email';
export type BadFlags = Record<FieldId, boolean>;

export interface ReceiptRowData {
  label: string;
  value: string;
}

export const INITIAL_VALUES: FormValues = {
  need: '',
  use: '',
  name: '',
  phone: '',
  email: '',
  town: '',
  cap: 49,
  room: 'Madurai',
  msg: '',
  reply: 'Phone call',
};
