export type SocialIcon = {
  _id?: string;
  name: string;
  image: {
    url: string;
    publicId: string;
  };
  icon: string;
  type: "machinery" | "property";
};
