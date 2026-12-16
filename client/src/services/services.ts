import makeRequest from "@/utils/makeRequest";

const addService = ({
  shortDescription,
  largeDescription,
  slug /*, token */,
}: any) => {
  return makeRequest({
    method: "POST",
    url: "api/services",
    body: JSON.stringify({ shortDescription, largeDescription, slug }),
    // token,
  });
};

export { addService };
