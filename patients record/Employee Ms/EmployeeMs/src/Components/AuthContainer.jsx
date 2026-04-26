import React, { useState } from 'react';

export const AuthContext = React.createContext();

const AuthContainer = ({ children }) => {
    const [isTermsAgreed, setIsTermsAgreed] = useState(false);

    return (
        <AuthContext.Provider value={{ isTermsAgreed, setIsTermsAgreed }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContainer;
