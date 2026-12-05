
export const API =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000/api/biblio";

export type Book = {
  id: number;
  title: string;
  author: string;
  publisher: string | null;
  country: string | null;
  language?: string | null;
  category: string;
  description: string;
  year: number | null;
  isbn: string | null;
  cover_url: string | null;
  has_ebook: boolean;
};

export type Account = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "reader";
  access_level: "read" | "download" | null;
};

export function getToken() {
  return typeof window === "undefined"
    ? null
    : localStorage.getItem("biblio_token");
}

export async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();

  const headers: Record<string, string> = {
    ...(options.body instanceof FormData
      ? {}
      : { "Content-Type": "application/json" }),
    ...(token
      ? { Authorization: `Bearer ${token}` }
      : {}),
    ...((options.headers as Record<string, string>) || {}),
  };

  const res = await fetch(`${API}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      data.message || `Erreur ${res.status}`
    );
  }

  return data as T;
}

export function cover(book: Book) {
  return book.cover_url || "";
}
