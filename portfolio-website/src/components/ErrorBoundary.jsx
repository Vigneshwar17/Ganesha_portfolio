import React from 'react'

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false, error: null, errorInfo: null }
    }

    static getDerivedStateFromError(error) {
        return { hasError: true }
    }

    componentDidCatch(error, errorInfo) {
        console.error('Error caught by boundary:', error, errorInfo)
        this.setState({
            error: error,
            errorInfo: errorInfo,
        })
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
                    <div className="max-w-2xl mx-auto text-center">
                        <h1 className="text-4xl font-bold text-cyan mb-4">Something went wrong</h1>
                        <p className="text-lg text-gray-300 mb-6">
                            The application encountered an error. Please check the console for details.
                        </p>
                        {process.env.NODE_ENV === 'development' && this.state.error && (
                            <div className="mt-8 p-6 bg-gray-900 rounded-lg text-left overflow-auto max-h-96">
                                <h2 className="text-xl font-bold text-red-400 mb-4">Error Details:</h2>
                                <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                                    {this.state.error.toString()}
                                    {this.state.errorInfo && (
                                        <>
                                            {'\n\n'}
                                            {this.state.errorInfo.componentStack}
                                        </>
                                    )}
                                </pre>
                            </div>
                        )}
                        <button
                            onClick={() => {
                                this.setState({ hasError: false, error: null, errorInfo: null })
                                window.location.reload()
                            }}
                            className="mt-6 px-6 py-3 bg-cyan text-black rounded-full font-bold hover:bg-cyan-light transition-colors"
                        >
                            Reload Page
                        </button>
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary




