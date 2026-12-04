import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon
} from 'n8n-workflow';

export class AnthiasCredentialsApi implements ICredentialType {
	name = 'anthiasCredentialsApi';
	displayName = 'Anthias Credentials API';

	documentationUrl = 'https://github.com/Screenly/Anthias/blob/master/docs/README.md#accessing-the-rest-api';

	// icon: Icon = 'file:AnthiasIcon.svg';
	icon: Icon = { light: 'file:AnthiasIcon.svg', dark: 'file:AnthiasIcon.svg' };

	properties: INodeProperties[] = [
		// The credentials to get from user and save encrypted.
		// Properties can be defined exactly in the same way
		// as node properties.
		{
			displayName: 'User Name',
			name: 'username',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Password',
			name: 'password',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
		},
		{
			displayName: 'Base URL (Including /api/v2)',
			name: 'baseUrl',
			type: 'string',
			default: '',
		},
	];

	// This credential is currently not used by any node directly
	// but the HTTP Request node can use it to make requests.
	// The credential is also testable due to the `test` property below
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			auth: {
				username: '={{ $credentials.username }}',
				password: '={{ $credentials.password }}',
			},
		},
	};

	// The block below tells how this credential can be tested
	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{ $credentials.baseUrl }}',
			url: '/info',
		},
	};
}
