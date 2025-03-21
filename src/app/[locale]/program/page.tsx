import { notFound } from "next/navigation";

export default async function Page({
  searchParams
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = (await searchParams)!;

  const type = params.type as string;
  const sub = params.sub as string;

  if (!(type || sub)) notFound();

  return <></>
}