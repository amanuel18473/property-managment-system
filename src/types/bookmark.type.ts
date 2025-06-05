export type BookmarkResponse = {
  success: boolean;
  message: string;
  data: Bookmark[];
};

export type Bookmark = {
  _id: string;
  user: string;
  itemType: string;
  item: Machinery | Property | null;
  createdAt: string;
  updatedAt: string;
  __v: number;
  id: string;
};

export type Machinery = {
  _id: string;
  name: string;
  price: string;
  imageUrls: ImageUrl[];
  id: string;
};

export type Property = null;

type ImageUrl = {
  url: string;
  publicId: string;
  _id: string;
  id: string;
};
