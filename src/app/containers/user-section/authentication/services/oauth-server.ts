import OAuth2Server from '@node-oauth/oauth2-server';
import OauthClientConnector from './oauth-client-connector.js';

const oauthServer = new OAuth2Server({
  model: new OauthClientConnector(),
});

export default oauthServer;