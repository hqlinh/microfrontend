
    export type RemoteKeys = 'app1';
    type PackageType<T> = T extends 'app1' ? typeof import('app1') :any;