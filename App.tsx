import {StatusBar, StyleSheet, useColorScheme, View, Text, Button, Alert,} from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import {usePolarAuth} from "./src/services/rest";
import {fetchHeartData} from "./src/services/rest/heart.tsx";
import {fetchSleepData} from "./src/services/rest/sleep.tsx";
import {useEffect} from "react";
import {checkAuthToken, clearAsyncStorage} from './src/services/storage/async_storage_helper.tsx';
import {formatDateYYYYMMDD, formatDateYYYYMMDDHHMMSS} from "./src/services/utils";
import {deleteUser, fetchUserData, registerUser} from "./src/services/rest/user.tsx";
import {
    getActivityDate, getActivityDateSamples,
} from "./src/services/rest/activities.tsx";

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
    const { accessToken, userId, expiration, setAccessToken, setUserId, setExpiration } = usePolarAuth();

    useEffect(() => {
        // Check existing auth tokens, disable Web Auth Flow launch
        checkAuthToken(setAccessToken, setUserId, setExpiration, false).then();
        if (accessToken) {
            console.log('Access Token:', accessToken);
        }
    }, [accessToken, setAccessToken, setExpiration, setUserId]); // Let checkAuthToken() have an empty dependency array to only run once on mount.

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Polar Access Link Integration</Text>
            <Text style={styles.tokens}>
                Access Token: {accessToken}{'\n'}Expiration: {formatDateYYYYMMDDHHMMSS(expiration)}{'\n'}User ID: {userId}
            </Text>
            <View style={styles.buttonContainer}>
                <Button title="Authorize Polar Access Link" onPress={() => {
                    console.log('🟢 Authorize button clicked');
                    // startOAuthFlow();
                    checkAuthToken(setAccessToken, setUserId, setExpiration, true).then();
                }}
                />
            </View>
            <View style={styles.buttonContainer}>
                <Button
                    title="Get Heart Metrics"
                    onPress={() => {
                        console.log('Get Heart Metrics...');
                        if(accessToken != null) {
                            fetchHeartData(accessToken).then();
                        } else {
                            Alert.alert('Error', 'Empty Access Token');
                        }
                    }}
                />
            </View>
            <View style={styles.buttonContainer}>
                <Button
                    title="Fetch Sleep Data"
                    onPress={async () => {
                        console.log('Get Sleep Data...');
                        if(accessToken != null) {
                            fetchSleepData(accessToken).then();
                        } else {
                            Alert.alert('Error', 'Empty Access Token');
                        }
                    }}
                />
            </View>
            {/*<View style={styles.buttonContainer}>*/}
            {/*    <Button*/}
            {/*        title="Get Activities (Legacy)"*/}
            {/*        onPress={() => {*/}
            {/*            console.log('Get Activities');*/}
            {/*            if(accessToken != null && userId != null) {*/}
            {/*                createActivityTransaction(accessToken, userId).then((transactionId : string) => {*/}
            {/*                    console.log(`Transaction ID: ${transactionId}`);*/}
            {/*                    if(transactionId != null) {*/}
            {/*                        getListActivities(accessToken, userId, transactionId).then(() => {*/}
            {/*                            commitTransaction(accessToken, userId, transactionId).then();*/}
            {/*                        });*/}

            {/*                    }*/}
            {/*                });*/}
            {/*            } else {*/}
            {/*                Alert.alert('Error', 'Empty Access Token');*/}
            {/*            }*/}
            {/*        }}*/}
            {/*    />*/}
            {/*</View>*/}

            <View style={styles.buttonContainer}>
                <Button
                    title={`Get Activities for ${formatDateYYYYMMDD(new Date().getTime())} (Beta)`}
                    onPress={() => {
                        console.log('Get Activities for Date');
                        if(accessToken != null && userId != null) {
                            getActivityDate(accessToken, formatDateYYYYMMDD(new Date().getTime())).then((data : string) => {
                                console.log(`Data: ${data}`);
                            });
                        } else {
                            Alert.alert('Error', 'Empty Access Token');
                        }
                    }}
                />
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title={`Get Activities with Samples for ${formatDateYYYYMMDD(new Date().getTime())} (Beta)`}
                    onPress={() => {
                        console.log('Get Activities for Date with Samples');
                        if(accessToken != null && userId != null) {
                            getActivityDateSamples(accessToken, formatDateYYYYMMDD(new Date().getTime())).then((data : string) => {
                                console.log(`Data: ${data}`);
                            });
                        } else {
                            Alert.alert('Error', 'Empty Access Token');
                        }
                    }}
                />
            </View>
            <View style={styles.buttonContainer}>
                <Button
                    title="Grant Access"
                    onPress={() => {
                        console.log('Grant Access');
                        if(accessToken != null && userId != null) {
                            registerUser(accessToken, userId).then();
                        } else {
                            Alert.alert('Error', 'Empty Access Token');
                        }
                    }}
                />
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="Get User Data"
                    onPress={() => {
                        console.log('Get User Data');
                        if(accessToken != null && userId != null) {
                            fetchUserData(accessToken, userId).then();
                        } else {
                            Alert.alert('Error', 'Empty Access Token');
                        }
                    }}
                />
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="Revoke Access"
                    onPress={() => {
                        console.log('Revoke Access');
                        if(accessToken != null && userId != null) {
                            deleteUser(accessToken, userId).then(() =>{
                                clearAsyncStorage().then(() => {
                                    console.log('Cleared Async Storage!');
                                    setAccessToken('');
                                    setExpiration(null);
                                    setUserId('');
                                });
                            });
                        } else {
                            Alert.alert('Error', 'Empty Access Token');
                        }
                    }}
                />
            </View>
            <View style={styles.buttonContainer}>
                <Button
                    title="DEBUG: Clear AsyncStorage"
                    onPress={() => {
                        Alert.alert('Are you sure?', 'This will clear all stored tokens.',
                            [{text: 'Cancel', style: 'cancel'},
                                {text: 'OK', onPress: () => {
                                        console.log('Clear stored Tokens');
                                        clearAsyncStorage().then(() => {
                                            console.log('Cleared!');
                                            setAccessToken('');
                                            setExpiration(null);
                                            setUserId('');
                                        });
                                    },
                                },
                            ]
                        );
                    }}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    buttonContainer: {
        marginTop: 20,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#ffffff',
    },
    title: {
        fontSize: 22,
        fontWeight: '600',
        marginBottom: 30,
        textAlign: 'center',
        color: '#000000',
    },
    tokens: {
        marginTop: 20,
        fontSize: 14,
        fontWeight: '400',
        color: 'green',
        textAlign: 'center',
    },
});

export default App;


