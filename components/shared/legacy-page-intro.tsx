
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-intro container">
      {/* <Eyebrow>{eyebrow}</Eyebrow> */}

      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
