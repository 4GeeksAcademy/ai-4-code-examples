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
    </section>
  );
};

export default HelloNamePage;
