import React, { useEffect } from "react";
import NavBar from "../Components/NavBar";
import { ApplicationTitle } from "../Components/ApplicationTitle";
import ApplicationForm from "../Components/ApplicationForm";
import JobList from "../Components/JobList";
import EmptyList from "../Components/EmptyList";
import Spinner from "../Components/Spinner";
import MinimalCount from "../Components/MinimalCount";
import { useJob } from "../Hooks/useJob";
import TabList from "../Components/TabList";
import SearchInput from "../Components/SearchInput";

const HomePage = () => {
  const {
    loading,
    data,
    errors,
    formData,
    handleChange,
    handleSubmit,
    handleStatusChange,
    deleteJob,
    recentJobs,
    submitLoading,
    tabChange,
    filterTab,
    newPage,
    dataStats,
    searchCompany,
  } = useJob();

  useEffect(() => {
    newPage(1);
  }, []);

  return (
    <>
      <ApplicationTitle />
      <ApplicationForm
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        formData={formData}
        errors={errors}
        submitLoading={submitLoading}
      />
      <MinimalCount count={dataStats} />
      <div className="jt-toolbar">
        <TabList tabChange={tabChange} filterTab={filterTab} />
        <SearchInput setCompanyName={searchCompany} />
      </div>
      {loading ? (
        <Spinner />
      ) : data?.items?.length > 0 ? (
        <JobList
          jobs={recentJobs}
          handleStatusChange={handleStatusChange}
          deleteJob={deleteJob}
        />
      ) : (
        <EmptyList />
      )}
    </>
  );
};

export default HomePage;
