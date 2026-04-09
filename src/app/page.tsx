import PortfolioClient from '@/components/PortfolioClient';
import { getProfile, getProjects, getSkills } from '@/lib/api';

export const revalidate = 60; 

export default async function Home() {
  try {
    const profileResponse = await getProfile();
    const projects = await getProjects();
    const skills = await getSkills();

    // Safety check for Django returning an array vs object
    const profile = Array.isArray(profileResponse) ? profileResponse[0] : profileResponse;

    if (!profile) {
      return (
        <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
          <div className="text-red-400 text-center space-y-2">
            <h2 className="text-2xl font-bold">No Profile Found</h2>
            <p className="text-neutral-500">Please add your profile in the Django Admin.</p>
          </div>
        </div>
      );
    }

    return (
      <PortfolioClient 
        profile={profile} 
        projects={projects || []} 
        skills={skills || []} 
      />
    );
  } catch (error) {
    console.error("API Connection Error:", error);
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-8 text-center">
        <h2 className="text-2xl font-bold text-red-400 mb-2">Backend Connection Error</h2>
        <p className="text-neutral-500 max-w-md">
          Next.js could not connect to the Django API. Make sure your local Django server is running, or check your Vercel Environment Variables.
        </p>
      </div>
    );
  }
}