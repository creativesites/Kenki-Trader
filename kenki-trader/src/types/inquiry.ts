export type InquiryData = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string;
  product_name: string | null;
  product_id: string | null;
  status: "new" | "contacted" | "closed";
  created_at: string;
  responded_at: string | null;
};
