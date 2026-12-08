import Link from "next/link";

interface CYOAChoiceProps {
  choice: IChoice;
}

const CYOAChoice = ({ choice }: CYOAChoiceProps) => {
  return (
    <li>
      <Link href={`/cyoa/${choice.target_page}`}>
        {choice.description} &mdash; Page {choice.target_page}
      </Link>
    </li>
  );
};

export default CYOAChoice;
