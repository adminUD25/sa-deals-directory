import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import BusinessList from './components/BusinessList';
import SubmissionForm from './components/SubmissionForm';
import AdminPanel from './components/AdminPanel';
import { Business, AppView } from './types';
import { INITIAL_BUSINESSES } from './constants';

const App: React.FC = () => {
  const [allBusinesses, setAllBusinesses] = useState<Business[]>(() => {
    // Lazy initialization to load from localStorage if available
    try {
      const savedBusinesses = localStorage.getItem('businesses');
      return savedBusinesses ? JSON.parse(savedBusinesses) : INITIAL_BUSINESSES;
    } catch (error) {
      console.error("Could not parse businesses from localStorage", error);
      return INITIAL_BUSINESSES;
    }
  });
  
  const [activeView, setActiveView] = useState<AppView>('directory');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [suburbFilter, setSuburbFilter] = useState('');
  const [postcodeFilter, setPostcodeFilter] = useState('');

  // Persist business data to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('businesses', JSON.stringify(allBusinesses));
    } catch (error) {
      console.error("Could not save businesses to localStorage", error);
    }
  }, [allBusinesses]);

  const approvedBusinesses = allBusinesses.filter(b => b.status === 'approved');
  const pendingSubmissions = allBusinesses.filter(b => b.status === 'pending');

  const [filteredBusinesses, setFilteredBusinesses] = useState(approvedBusinesses);

  useEffect(() => {
    const lowercasedTerm = searchTerm.toLowerCase();
    const lowercasedSuburb = suburbFilter.toLowerCase();
    
    const results = approvedBusinesses.filter(biz => {
      const lowercasedAddress = biz.address.toLowerCase();

      const searchTermMatch = (biz.name.toLowerCase().includes(lowercasedTerm) ||
       biz.description.toLowerCase().includes(lowercasedTerm));
      const categoryMatch = (categoryFilter === '' || biz.category === categoryFilter);
      const suburbMatch = (suburbFilter === '' || lowercasedAddress.includes(lowercasedSuburb));
      const postcodeMatch = (postcodeFilter === '' || lowercasedAddress.includes(postcodeFilter));
      
      return searchTermMatch && categoryMatch && suburbMatch && postcodeMatch;
    });
    setFilteredBusinesses(results);
  }, [searchTerm, categoryFilter, suburbFilter, postcodeFilter, allBusinesses]);

  const handleSubmission = useCallback((newBusinessData: Omit<Business, 'id' | 'status'>) => {
    const newBusiness: Business = {
      ...newBusinessData,
      id: new Date().getTime().toString(),
      status: 'pending',
    };
    setAllBusinesses(prev => [...prev, newBusiness]);
  }, []);

  const handleApprove = useCallback((id: string, updatedBusiness: Business) => {
    setAllBusinesses(prev => prev.map(biz => biz.id === id ? { ...updatedBusiness, status: 'approved' } : biz));
  }, []);

  const handleReject = useCallback((id:string) => {
    // In a real app, you might set status to 'rejected' or archive. Here, we just filter it out.
    setAllBusinesses(prev => prev.filter(biz => biz.id !== id));
  }, []);
  
  const renderContent = () => {
    switch (activeView) {
      case 'form':
        return <SubmissionForm onSubmission={handleSubmission} />;
      case 'admin':
        return <AdminPanel pendingSubmissions={pendingSubmissions} onApprove={handleApprove} onReject={handleReject} />;
      case 'directory':
      default:
        return (
          <BusinessList 
            businesses={filteredBusinesses} 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            suburbFilter={suburbFilter}
            setSuburbFilter={setSuburbFilter}
            postcodeFilter={postcodeFilter}
            setPostcodeFilter={setPostcodeFilter}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 dark:text-gray-100">
      <Header activeView={activeView} setActiveView={setActiveView} pendingCount={pendingSubmissions.length}/>
      <main className="flex-grow flex flex-col container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;