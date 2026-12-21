import { Link, useLocation } from 'react-router-dom';
import { BsArrowRight } from 'react-icons/bs';

const DoctorCard = ({ doctor }) => {
  const { name, qualifications, photo, role, bio, links, slug } = doctor;
  const { pathname } = useLocation();
  const isProfile = pathname.toLowerCase() === '/ourdoctors';

  return (
    <article id={slug} className="flex flex-col p-3 lg:p-5 bg-white shadow-md rounded-lg scroll-mt-28">
      <img src={photo} className="w-full rounded-lg" alt={name + ' — Sheer Health co-founder'} loading="lazy" />
      <h2 className="text-[18px] lg:text-[26px] font-semibold text-headingColor mt-3 lg:mt-5">
        {name}
      </h2>
      <p className="mt-2 text-[14px] lg:text-[16px] font-semibold text-headingColor">{qualifications}</p>
      <p className="mt-2 text-[14px] text-textColor">{role}</p>
      <p className="mt-4 text-[15px] leading-7 text-textColor">{bio}</p>
      {links?.length > 0 && (
        <ul className="mt-4 space-y-2">
          {links.map(({ text, href }) => (
            <li key={href}>
              <a className="text-primaryColor underline text-sm" href={href} target="_blank" rel="noopener noreferrer">{text}</a>
            </li>
          ))}
        </ul>
      )}
      {!isProfile && (
        <Link
          to="/OurDoctors"
          className="mt-auto pt-5 inline-flex self-start items-center gap-2 font-semibold text-primaryColor"
        >
          Meet our doctors <BsArrowRight aria-hidden="true" />
        </Link>
      )}
    </article>
  );
};

export default DoctorCard;
