/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
        return [
            {
                source: '/api/patients/:path*',
                destination: 'http://patient-service:8082/api/patients/:path*',
            },
            {
                source: '/api/patients',
                destination: 'http://patient-service:8082/api/patients',
            },
            {
                source: '/api/appointments/:path*',
                destination: 'http://appointment-service:8083/api/appointments/:path*',
            },
            {
                source: '/api/appointments',
                destination: 'http://appointment-service:8083/api/appointments',
            },
            {
                source: '/api/medical-records/:path*',
                destination: 'http://medical-record-service:8084/api/medical-records/:path*',
            },
            {
                source: '/api/medical-records',
                destination: 'http://medical-record-service:8084/api/medical-records',
            },
            {
                source: '/api/prescriptions/:path*',
                destination: 'http://prescription-service:8085/api/prescriptions/:path*',
            },
            {
                source: '/api/prescriptions',
                destination: 'http://prescription-service:8085/api/prescriptions',
            },
            {
                source: '/api/billing/:path*',
                destination: 'http://billing-service:8086/api/billing/:path*',
            },
            {
                source: '/api/billing',
                destination: 'http://billing-service:8086/api/billing',
            },
            {
                source: '/api/auth/:path*',
                destination: 'http://auth-service:8081/api/auth/:path*',
            },
            {
                source: '/api/auth',
                destination: 'http://auth-service:8081/api/auth',
            },
            {
                source: '/api/laboratory/:path*',
                destination: 'http://laboratory-service:8000/api/laboratory/:path*',
            },
            {
                source: '/api/laboratory',
                destination: 'http://laboratory-service:8000/api/laboratory',
            },
        ];
    },
};

module.exports = nextConfig;

