import React from "react";

export default function Contact() {
  return (
    <div className="tw-container tw-mx-auto tw-px-4 tw-py-12 tw-min-h-screen tw-flex tw-flex-col tw-justify-center">
      <h1 className="tw-text-4xl tw-font-bold tw-text-center tw-text-yellow-400 tw-mb-8">
        Contact Us
      </h1>
      <div className="tw-max-w-lg tw-mx-auto tw-bg-black/30 tw-backdrop-blur-sm tw-p-8 tw-rounded-lg tw-shadow-lg tw-text-white">
        <div className="tw-space-y-6">
          <div>
            <h2 className="tw-text-xl tw-font-semibold tw-text-yellow-400 tw-mb-2">Company Name</h2>
            <p className="tw-text-gray-300">Sai Imports Exports Agro</p>
          </div>
          <div>
            <h2 className="tw-text-xl tw-font-semibold tw-text-yellow-400 tw-mb-2">Phone</h2>
            <p className="tw-text-gray-300">
              <a
                href="tel:+911234567890"
                className="tw-text-blue-400 hover:tw-underline"
              >
                +91 8595827184
              </a>
            </p>
          </div>
          <div>
            <h2 className="tw-text-xl tw-font-semibold tw-text-yellow-400 tw-mb-2">Email</h2>
            <p className="tw-text-gray-300">
              <a
                href="mailto:saiimportexportagro0@gmail.com"
                className="tw-text-blue-400 hover:tw-underline"
              >
                saiimportexportagro0@gmail.com
              </a>
            </p>
          </div>
          <div>
            <h2 className="tw-text-xl tw-font-semibold tw-text-yellow-400 tw-mb-2">Address</h2>
            <p className="tw-text-gray-300">
              Hanuman Mandir, 88, Shipra Sun City Kanawani,<br />
              Pusta Road, Kanawani Village,<br />
              Ghaziabad, Uttar Pradesh - 201014
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}