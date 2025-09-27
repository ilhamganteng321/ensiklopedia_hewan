"use client"
import { useState, useEffect } from 'react';
import { Search, Filter, Grid, List, Info, Zap, Heart, Eye, Droplets, Wind, Fish, Bone, Home, X } from 'lucide-react';

export default function AnimalEncyclopedia() {
  const [animals, setAnimals] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedAnimal, setSelectedAnimal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch animals data
  useEffect(() => {
    const fetchAnimals = async () => {
      try {
        const response = await fetch('/api/hewan');
        if (!response.ok) throw new Error('Failed to fetch animals');
        const data = await response.json();
        setAnimals(data);
      } catch (err) {
        setError('Error loading animals data');
        console.error(err);
      }
    };

    const fetchClasses = async () => {
      try {
        // Fetch all class types (1-7 typically in zoo dataset)
        const classPromises = [];
        for (let i = 1; i <= 7; i++) {
          classPromises.push(
            fetch(`/api/hewan/${i}`)
              .then(res => res.ok ? res.json() : null)
              .catch(() => null)
          );
        }
        
        const classResults = await Promise.all(classPromises);
        const validClasses = classResults.filter(result => result && result[0]);
        setClasses(validClasses.map(result => result[0]));
      } catch (err) {
        console.error('Error loading classes:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnimals();
    fetchClasses();
  }, []);

  // Filter animals based on search and class
  const filteredAnimals = animals.filter(animal => {
    const matchesSearch = animal.animal_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === '' || animal.class_type.toString() === selectedClass;
    return matchesSearch && matchesClass;
  });

  const getClassTypeName = (classNumber) => {
    const classData = classes.find(c => c.Class_Number === classNumber);
    return classData ? classData.Class_Type : `Class ${classNumber}`;
  };

  const getAnimalFeatures = (animal) => {
    const features = [];
    if (animal.hair) features.push({ icon: <div className="w-3 h-3 bg-amber-500 rounded-full"></div>, label: 'Hair', color: 'bg-amber-50 text-amber-700 border-amber-200' });
    if (animal.feathers) features.push({ icon: <Wind className="w-3 h-3" />, label: 'Feathers', color: 'bg-teal-50 text-teal-700 border-teal-200' });
    if (animal.eggs) features.push({ icon: <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>, label: 'Eggs', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' });
    if (animal.milk) features.push({ icon: <Droplets className="w-3 h-3" />, label: 'Milk', color: 'bg-blue-50 text-blue-700 border-blue-200' });
    if (animal.airborne) features.push({ icon: <Wind className="w-3 h-3" />, label: 'Airborne', color: 'bg-sky-50 text-sky-700 border-sky-200' });
    if (animal.aquatic) features.push({ icon: <Fish className="w-3 h-3" />, label: 'Aquatic', color: 'bg-cyan-50 text-cyan-700 border-cyan-200' });
    if (animal.predator) features.push({ icon: <Zap className="w-3 h-3" />, label: 'Predator', color: 'bg-red-50 text-red-700 border-red-200' });
    if (animal.venomous) features.push({ icon: <div className="w-3 h-3 bg-purple-500 rounded-full"></div>, label: 'Venomous', color: 'bg-purple-50 text-purple-700 border-purple-200' });
    if (animal.backbone) features.push({ icon: <Bone className="w-3 h-3" />, label: 'Backbone', color: 'bg-orange-50 text-orange-700 border-orange-200' });
    if (animal.domestic) features.push({ icon: <Home className="w-3 h-3" />, label: 'Domestic', color: 'bg-green-50 text-green-700 border-green-200' });
    return features;
  };

  const handleAnimalClick = (animal) => {
    setSelectedAnimal(animal);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedAnimal(null);
    document.body.style.overflow = 'auto'; // Restore scrolling
  };

  const AnimalCard = ({ animal }) => (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 border-2 border-transparent hover:border-blue-300 active:scale-95 active:border-blue-500 active:bg-blue-50"
      onClick={() => handleAnimalClick(animal)}
      onKeyDown={(e) => e.key === 'Enter' && handleAnimalClick(animal)}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${animal.animal_name}`}
    >
      <div className="p-4 sm:p-6">
        <div className="flex justify-between items-start mb-3 sm:mb-4">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 capitalize truncate pr-2">
            {animal.animal_name}
          </h3>
          <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0">
            {getClassTypeName(animal.class_type)}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mb-3 sm:mb-4 text-xs sm:text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <span className="font-semibold">Legs:</span> {animal.legs}
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold">Size:</span> {animal.catsize ? 'Cat-size' : 'Large'}
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold">Tail:</span> {animal.tail ? 'Yes' : 'No'}
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold">Fins:</span> {animal.fins ? 'Yes' : 'No'}
          </div>
        </div>

        <div className="flex flex-wrap gap-1 sm:gap-2">
          {getAnimalFeatures(animal).slice(0, 4).map((feature, idx) => (
            <div key={idx} className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${feature.color} transition-colors`}>
              {feature.icon}
              <span className="hidden sm:inline">{feature.label}</span>
            </div>
          ))}
          {getAnimalFeatures(animal).length > 4 && (
            <div className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
              +{getAnimalFeatures(animal).length - 4}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const AnimalListItem = ({ animal }) => (
    <div 
      className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer border-2 border-transparent hover:border-blue-200 active:border-blue-400 active:bg-blue-50 active:scale-[0.98]"
      onClick={() => handleAnimalClick(animal)}
      onKeyDown={(e) => e.key === 'Enter' && handleAnimalClick(animal)}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${animal.animal_name}`}
    >
      <div className="p-3 sm:p-4 flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
            <h3 className="text-base sm:text-lg font-semibold text-gray-800 capitalize truncate">
              {animal.animal_name}
            </h3>
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap flex-shrink-0">
              {getClassTypeName(animal.class_type)}
            </span>
          </div>
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {getAnimalFeatures(animal).slice(0, 6).map((feature, idx) => (
              <div key={idx} className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${feature.color}`}>
                {feature.icon}
                <span>{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
        <Info className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0 ml-2" />
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm sm:text-base">Loading animals data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Animal Encyclopedia
              </h1>
              <p className="text-gray-600 mt-1 text-sm sm:text-base">Explore the fascinating world of animals</p>
            </div>
            
            <div className="flex items-center justify-center gap-2 bg-gray-50 p-1 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-all duration-200 flex items-center gap-1 ${
                  viewMode === 'grid' 
                    ? 'bg-white text-blue-600 shadow-sm border border-blue-200' 
                    : 'text-gray-600 hover:text-blue-600 hover:bg-white'
                }`}
                aria-label="Grid view"
              >
                <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm hidden sm:inline">Grid</span>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-all duration-200 flex items-center gap-1 ${
                  viewMode === 'list' 
                    ? 'bg-white text-blue-600 shadow-sm border border-blue-200' 
                    : 'text-gray-600 hover:text-blue-600 hover:bg-white'
                }`}
                aria-label="List view"
              >
                <List className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm hidden sm:inline">List</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 sm:p-4 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  type="text"
                  placeholder="Search animals..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm text-black sm:text-base"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="sm:w-48 lg:w-64">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black w-4 h-4 sm:w-5 sm:h-5" />
                <select
                  className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white text-black text-sm sm:text-base"
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                >
                  <option value="">All Classes</option>
                  {classes.map(cls => (
                    <option key={cls.Class_Number} value={cls.Class_Number.toString()}>
                      {cls.Class_Type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <p className="text-gray-600 text-sm sm:text-base">
            Showing <span className="font-semibold text-blue-600">{filteredAnimals.length}</span> of <span className="font-semibold">{animals.length}</span> animals
          </p>
          {selectedClass && (
            <button
              onClick={() => setSelectedClass('')}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-1 bg-blue-50 rounded-lg transition-colors"
            >
              Clear filter
            </button>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
            <p className="text-red-700 text-sm sm:text-base">{error}</p>
          </div>
        )}

        {/* Animals Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {filteredAnimals.map(animal => (
              <AnimalCard key={animal.id} animal={animal} />
            ))}
          </div>
        ) : (
          <div className="space-y-2 sm:space-y-3">
            {filteredAnimals.map(animal => (
              <AnimalListItem key={animal.id} animal={animal} />
            ))}
          </div>
        )}

        {filteredAnimals.length === 0 && !loading && (
          <div className="text-center py-8 sm:py-12">
            <div className="text-gray-300 mb-4">
              <Search className="w-16 h-16 sm:w-20 sm:h-20 mx-auto" />
            </div>
            <h3 className="text-lg sm:text-xl font-medium text-gray-900 mb-2">No animals found</h3>
            <p className="text-gray-600 text-sm sm:text-base">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Animal Detail Modal */}
      {isModalOpen && selectedAnimal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-3 sm:p-4 z-50 animate-fadeIn"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-6">
              <div className="flex justify-between items-start mb-4 sm:mb-6">
                <div className="pr-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 capitalize mb-2">
                    {selectedAnimal.animal_name}
                  </h2>
                  <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {getClassTypeName(selectedAnimal.class_type)}
                  </span>
                </div>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100 flex-shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
                    Physical Characteristics
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-2 rounded-lg even:bg-gray-50">
                        <span className="text-gray-600">Number of legs:</span>
                        <span className="font-medium text-blue-600">{selectedAnimal.legs}</span>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded-lg even:bg-gray-50">
                        <span className="text-gray-600">Size category:</span>
                        <span className="font-medium text-blue-600">{selectedAnimal.catsize ? 'Cat-size' : 'Large'}</span>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded-lg even:bg-gray-50">
                        <span className="text-gray-600">Has tail:</span>
                        <span className={`font-medium ${selectedAnimal.tail ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedAnimal.tail ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded-lg even:bg-gray-50">
                        <span className="text-gray-600">Has fins:</span>
                        <span className={`font-medium ${selectedAnimal.fins ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedAnimal.fins ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-2 rounded-lg even:bg-gray-50">
                        <span className="text-gray-600">Has backbone:</span>
                        <span className={`font-medium ${selectedAnimal.backbone ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedAnimal.backbone ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded-lg even:bg-gray-50">
                        <span className="text-gray-600">Has teeth:</span>
                        <span className={`font-medium ${selectedAnimal.toothed ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedAnimal.toothed ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded-lg even:bg-gray-50">
                        <span className="text-gray-600">Breathes:</span>
                        <span className={`font-medium ${selectedAnimal.breathes ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedAnimal.breathes ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded-lg even:bg-gray-50">
                        <span className="text-gray-600">Domestic:</span>
                        <span className={`font-medium ${selectedAnimal.domestic ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedAnimal.domestic ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <div className="w-1 h-6 bg-green-500 rounded-full"></div>
                    Features & Abilities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {getAnimalFeatures(selectedAnimal).map((feature, idx) => (
                      <div key={idx} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm border ${feature.color} transition-transform hover:scale-105`}>
                        {feature.icon}
                        <span className="font-medium">{feature.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}