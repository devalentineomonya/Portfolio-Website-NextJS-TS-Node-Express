import React from "react";

export function generateStaticParams() {
  return [{ blogId: "coming-soon" }];
}

const page = () => {
  return (
    <div className="h-[calc(100vh-6rem)] flex items-center justify-center ">
      <h1 className="text-5xl font-medium">Coming Soon</h1>
    </div>
  );
};

export default page;
