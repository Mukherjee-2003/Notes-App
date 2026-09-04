

const ErrorComponent = ({ message }) => {
    return (
        <p className="text-red-500 text-sm font-medium bg-red-100 p-2 rounded-md border border-red-200">
            {message}
        </p>
    );
};

export default ErrorComponent;
