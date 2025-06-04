export type User = {
  _id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  provider: string;
  role: string;
  createdAt: string;
  updatedAt: string;
  avator?: {
    url: string;
    public_id: string;
  };
};
