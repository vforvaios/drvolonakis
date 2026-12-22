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

const getHomeServices = () => {
  return makeRequest({
    method: "GET",
    url: "api/services/home",
  });
};

const getServiceDetailsBySlug = (slug: string) => {
  return makeRequest({
    method: "GET",
    url: `api/services/${slug}`,
  });
};

const getAdminServiceById = async (id: string) => {
  return makeRequest({
    method: "GET",
    url: `api/services/admin/${id}`,
  });
};

const updateService = async ({
  id,
  ...service
}: {
  id: string;
  shortDescription: string;
  largeDescription: string;
  slug: string;
}) => {
  return makeRequest({
    method: "PUT",
    url: `api/services/${id}`,
    body: JSON.stringify(service),
  });
};

const deleteService = async (id: number) => {
  return makeRequest({
    method: "DELETE",
    url: `api/services/${id}`,
  });
};

export {
  getAdminServiceById,
  addService,
  getAdminServices,
  getServiceDetailsBySlug,
  getServices,
  getHomeServices,
  updateService,
  deleteService,
};
