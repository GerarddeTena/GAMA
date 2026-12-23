const serverURL = '';
export const setPlayerRequests = async (playerData) => {
    const setPlayer = await fetch(`${serverURL}/player`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(playerData)
    });
    if (!setPlayer.ok) {
        throw Error('Error Setting Player');
    }
    return await setPlayer.json();
};
export const getPlayerRequests = async () => {
    const getPlayer = await fetch(`${serverURL}/player`);
    if (!getPlayer.ok) {
        throw Error('Error Getting Players');
    }
    return await getPlayer.json();
};
const getPlayerById = async (id) => {
    const getPlayers = await fetch(`${serverURL}/player/${id}`);
    if (!getPlayers.ok) {
        throw Error('Error Getting Player by ID');
    }
    return await getPlayers.json();
};
export const deletePlayerRequests = async (id) => {
    const deletePlayer = await fetch(`${serverURL}/player`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
    });
    if (!deletePlayer.ok) {
        throw Error('Error Deleting Player');
    }
    return await deletePlayer.json();
};
