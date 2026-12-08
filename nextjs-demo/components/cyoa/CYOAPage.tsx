import Image from "next/image";
import CYOAChoice from "./CYOAChoice";

interface CYOAPageProps {
  page: IPage;
}

const CYOAPage = ({ page }: CYOAPageProps) => {
  return (
    <>
      <article>
        {page.img ? (
          <Image
            src={page.img}
            width={350}
            height={350}
            alt={page.img_alt ? page.img_alt : ""}
          />
        ) : (
          ""
        )}
        <p>{page.passage}</p>
        <ul>
          {page.is_ending ? (
            <CYOAChoice
              choice={{
                description: "Oof, that could have gone better.  Try again?",
                target_page: 0,
              }}
            />
          ) : (
            <>
              {page.choices?.map((choice, idx) => (
                <CYOAChoice key={idx} choice={choice} />
              ))}
            </>
          )}
        </ul>
      </article>
    </>
  );
};

export default CYOAPage;
