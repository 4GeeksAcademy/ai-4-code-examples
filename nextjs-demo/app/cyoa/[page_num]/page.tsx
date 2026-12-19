import CYOAPage from "@/components/cyoa/CYOAPage";
import cyoa_book from "@/data/adventure";

export const instant = false;

interface PageProps {
  params: Promise<{
    page_num: number;
  }>;
}

const Page = async ({ params }: PageProps) => {
  const { page_num } = await params;

  return (
    <>
      <CYOAPage page={cyoa_book.pages[page_num]} />
    </>
  );
};

export default Page;
