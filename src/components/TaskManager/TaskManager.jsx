import { ErrorBoundary } from "react-error-boundary";
import { Suspense } from "react";

import TaskBoard from './TaskBoard';

export default function TaskManager() {
  return (
      <>
        <ErrorBoundary fallback={<div>Something went wrong.</div>}>
            <Suspense fallback={<div>Loading...</div>}>
                <TaskBoard />
            </Suspense>
        </ErrorBoundary>
      </>
  )
}