// Standalone local stub replacing the Base44 SDK client.
// Keeps public pages rendering cleanly without a Base44 backend.

const emptyList = async () => [];
const emptyObject = async () => ({});
const emptyCount = async () => 0;

const createEntityStub = () => ({
  list: emptyList,
  filter: emptyList,
  get: async () => null,
  count: emptyCount,
  create: emptyObject,
  update: emptyObject,
  delete: emptyObject,
});

const entities = new Proxy(
  {},
  {
    get: (_target, prop) => {
      if (prop === 'then') return undefined;
      return createEntityStub();
    },
  }
);

export const appClient = {
  entities,
  auth: {
    me: async () => null,
    isAuthenticated: () => false,
    setToken: () => {},
    logout: () => {},
    redirectToLogin: () => {},
    loginViaEmailPassword: async () => {
      throw new Error('Authentication backend is not connected yet.');
    },
    loginWithProvider: () => {},
    register: async () => {
      throw new Error('Registration backend is not connected yet.');
    },
    verifyOtp: async () => {
      throw new Error('OTP verification backend is not connected yet.');
    },
    resendOtp: async () => {},
    resetPasswordRequest: async () => {},
    resetPassword: async () => {},
  },
  functions: {
    invoke: async () => ({ data: null }),
  },
  integrations: {
    Core: {
      UploadPublicFile: async () => ({ file_url: '' }),
      UploadPrivateFile: async () => ({ file_uri: '' }),
    },
  },
};

export const base44 = appClient;