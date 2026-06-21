import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

export function RouteErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();

  const message = isRouteErrorResponse(error)
    ? error.statusText
    : error instanceof Error
      ? error.message
      : "Something went wrong";

  return (
    <Layout title="Error">
      <div className="page-container space-y-4 text-center">
        <p className="text-4xl">⚠️</p>
        <p className="font-semibold">{message}</p>
        <button type="button" onClick={() => navigate("/")} className="btn-primary">
          Go Home
        </button>
        <button
          type="button"
          onClick={() => navigate("/practice")}
          className="btn-secondary"
        >
          Go to Practice
        </button>
      </div>
    </Layout>
  );
}
