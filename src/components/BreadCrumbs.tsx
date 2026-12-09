// Product trail: Home > Brand > Product.
import { BreadcrumbElementsInterface } from "@/types/breadcrumbElements.types";
import Link from "next/link";
import React from "react";
import { FaChevronRight } from "react-icons/fa";
import { IoMdList } from "react-icons/io";

const BreadCrumbs = ({
  breadcrumbElements,
}: {
  breadcrumbElements: BreadcrumbElementsInterface[];
}) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 min-w-0">
      <ol className="flex max-h-9 flex-wrap items-center gap-x-2 gap-y-1 overflow-hidden text-[10px] sm:text-xs md:gap-x-3 md:text-[13px] text-slate-300">
        <li className="flex flex-none items-center">
          <Link
            href={`/brand`}
            aria-label="All brands"
            className="hover:text-white"
          >
            <IoMdList size={16} />
          </Link>
        </li>
        {breadcrumbElements.map(
          (element: BreadcrumbElementsInterface, index: number) => {
            const last = index === breadcrumbElements.length - 1;

            return (
              <li
                key={`${element.text}-${index}`}
                className={`flex items-center gap-2 md:gap-3 eclipse${
                  last ? "min-w-0 flex-[1_1_0%]" : "flex-none"
                }`}
              >
                <FaChevronRight
                  size={12}
                  className="flex-none text-slate-500"
                  aria-hidden="true"
                />
                {!last ? (
                  <Link
                    href={`/${element.link}`}
                    className={`whitespace-nowrap hover:text-white`}
                  >
                    {element.text}
                  </Link>
                ) : (
                  <span
                    aria-current="page"
                    title={element.text}
                    className={`min-w-0 eclipse text-slate-400`}
                  >
                    {element.text}
                  </span>
                )}
              </li>
            );
          },
        )}
      </ol>
    </nav>
  );
};

export default BreadCrumbs;
