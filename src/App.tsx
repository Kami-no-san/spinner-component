import { Spinner } from './components/Spinner'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Spinner Component Demo</h1>
        
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Default Spinner</h2>
            <Spinner />
          </div>
          
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Size Variants</h2>
            <div className="flex gap-4 items-center">
              <Spinner size="mini" />
              <Spinner size="default" />
              <Spinner size="large" />
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Color Variants</h2>
            <div className="flex gap-4 items-center">
              <Spinner color="default" />
              <Spinner color="success" />
              <Spinner color="warning" />
              <Spinner color="error" />
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Custom Size</h2>
            <Spinner className="w-12 h-12" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
