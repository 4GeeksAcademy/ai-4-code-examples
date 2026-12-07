import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

interface HelloNameProps {
  params: Promise<{
    name: string;
  }>;
}

const HelloNamePage = async ({ params }: HelloNameProps) => {
  const { name } = await params;

  return (
    <section className="container w-full flex flex-col gap-3 items-center pt-3">
      <h1 className="text-2xl font-extrabold">Hello {name}</h1>
      <a href="/hello/Grizelle">Say hi to Grizelle!</a>
      <Link href="/hello/Sombra">Say hi to Sombra!</Link>
      <Image
        src="/everything_explodes.jpg"
        alt="Everything explodes"
        width={250}
        height={500}
      />
    </section>
  );
};

export default HelloNamePage;
