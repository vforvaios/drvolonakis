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

const getAdminServices = () => {
  return makeRequest({
    method: "GET",
    url: "api/services",
  });
};

const getServices = () => {
  return makeRequest({
    method: "GET",
    url: "api/services/active",
  });
};

const getServiceDetailsBySlug = (slug: string) => {
  return makeRequest({
    method: "GET",
    url: `api/services/${slug}`,
  });
};

export { addService, getAdminServices, getServiceDetailsBySlug, getServices };
