import Layout from './Layout';
import { Link } from '@inertiajs/react';
import ProfileImage from './Components/ProfileImage';

export default function Home() {
  return (
    <Layout title="Hi, I'm Glenn">
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <img
                src="/storage/profile-pic.jpg" 
                alt="Profile"
                className="rounded-full w-64 h-64 object-cover mx-auto shadow-lg"
                onError={(e) => {
                  console.error('Failed to load profile image');
                  e.target.src = '/storage/default-avatar.jpg';
                }}
              />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">
              I'm Glenn C. Magsumbol
            </h1>
            <h1 className="text-2xl font-semibold text-gray-700">
              Impostor Developer
            </h1>
            <div className="mt-8">
              <Link
                href="/projects"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
