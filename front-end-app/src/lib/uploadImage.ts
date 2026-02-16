import { supabase } from "./supabaseClient";

export async function uploadImage(file: File) {
  const fileName = `${Date.now()}-${file.name}`;

  const { error } = await supabase.storage
    .from("check-list")   
    .upload(fileName, file);

  if (error) throw error;

  const { data } = supabase.storage
    .from("check-list")
    .getPublicUrl(fileName);

  return data.publicUrl;
}
